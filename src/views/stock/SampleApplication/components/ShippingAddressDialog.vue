<template>
  <el-dialog :visible.sync="dialogVisible" :append-to-body="true" :close-on-click-modal="false" title="明细信息" width="1200px" :top="+orderFlag===3 ? '25vh': '5vh'">
    <el-form ref="formdata" :model="formdata" :rules="rules" label-position="right" label-width="120px" :disabled="+orderFlag === 3">
      <el-row v-if="orderFlag !== 3">
        <el-col :span="17">
          <el-col :span="12">
            <el-form-item label="收件人姓名" prop="receiver_name">
              <el-input v-model="formdata.receiver_name" v-trim placeholder="请输入" clearable />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="收件人电话" prop="receiver_mobile">
              <el-input v-model="formdata.receiver_mobile" v-trim placeholder="请输入" clearable />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item prop="receiver_area" label="省市区">
              <AreaCascaderSelect
                :selected-value.sync="formdata.receiver_area"
                :using-external-data-sources="true"
                :options="areaCascaderSelectOptions"
                @changeAreaCascader="(value) => changeAreaCascader(value, formdata)"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="收件详细地址" prop="receiver_address">
              <el-input v-model="formdata.receiver_address" v-trim placeholder="请输入" clearable />
            </el-form-item>
          </el-col>
          <el-col v-if="isCrossBorder === 1" :span="12">
            <el-form-item label="身份证姓名" prop="idcard_name">
              <el-input v-model="formdata.idcard_name" v-trim placeholder="请输入" clearable />
            </el-form-item>
          </el-col>
          <el-col v-if="isCrossBorder === 1" :span="12">
            <el-form-item label="身份证号码" prop="idcard">
              <el-input v-model="formdata.idcard" v-trim placeholder="请输入" clearable />
            </el-form-item>
          </el-col>
          <el-col v-if="isCrossBorder === 1" :span="12">
            <el-form-item label="发货仓库" prop="warehouse_name">
              <el-input v-model="formdata.warehouse_name" disabled placeholder="请输入" clearable />
            </el-form-item>
          </el-col>
          <el-col v-if="showComponent.includes('1')" :span="12">
            <el-form-item label="店铺" prop="really_shop_no">
              <el-select
                v-model="formdata.really_shop_no"
                filterable
                clearable
                placeholder="请选择"
                :remote-method="(query) => remoteGetShopList(query, formdata)"
                remote
                class="w100"
              >
                <el-option v-for="item in (formdata.shopList)" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col v-if="showComponent.includes('3')" :span="12">
            <el-form-item label="分销客户" prop="fx_seller_id">
              <el-select
                v-model="formdata.fx_seller_id"
                filterable
                clearable
                placeholder="请选择"
                :remote-method="(query) => remoteSellerListByConditionList(query, formdata)"
                remote
                class="w100"
              >
                <el-option v-for="item in (formdata.sellerListByConditionList)" :key="item.id" :label="item.seller_nickname" :value="item.id" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col v-if="showComponent.includes('2')" :span="12">
            <el-form-item label="红人" prop="celebrity_id">
              <el-select
                v-model="formdata.celebrity_id"
                filterable
                clearable
                placeholder="请选择"
                :remote-method="(query) => remoteCelebrityLibraryList(query, formdata)"
                remote
                class="w100"
              >
                <el-option v-for="item in (formdata.celebrityLibraryList)" :key="item.id" :label="item.nick_name" :value="item.id" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="行备注" prop="remark">
              <el-input v-model="formdata.remark" v-trim placeholder="请输入" clearable type="textarea" :rows="3" />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="行附件" prop="file_list">
              <UploadFile
                :files="formdata.file_list"
                :accepted-files="'.jpg,.gif,.png,.pdf,.xls,.doc,.docx,.xlsx'"
                :max-files="5"
                :version="2"
                :is-allow="+orderFlag !== 3"
                :disabled="true"
                @changeFileList="changeFileList"
              />
            </el-form-item>
          </el-col>
        </el-col>
        <el-col :span="7">
          <el-form-item prop="identification_address" label-width="25px">
            <el-input
              v-model="originalAddress"
              v-trim
              :rows="7"
              type="textarea"
              placeholder="粘贴如“张三，13812345678，上海市浦东新区盛夏路500号”的信息，可智能识别姓名、电话、地址。"
            />
          </el-form-item>
          <div class="text-right">
            <el-button class="primary-btn" type="primary" :loading="parseLoading" @click="handleAddressParse">自动解析地址</el-button>
          </div>
        </el-col>
      </el-row>
      <!-- 商品信息 -->
      <el-row>
        <div v-if="orderFlag !== 3" class="mg_bom_10">
          <el-button type="text" class="fz-l btnColor" @click="handleOpenProductDialog">添加</el-button>
          <el-button type="text" class="fz-l btnColor" @click="handleImport()">导入</el-button>
          <el-button
            type="text"
            class="fz-l btnColor"
            :disabled="multipleSelection.length < 1"
            @click="handleRemove"
          >批量删除 <span v-if="multipleSelection.length" class="fz-13 btnColor">( {{ multipleSelection.length }} )</span>
          </el-button>
        </div>
      </el-row>
      <el-row>
        <CommonTable
          ref="table"
          :selection="+orderFlag!==3"
          :total="total"
          :list="list"
          :field-conf="fieldConf"
          height="30vh"
          @getSelectionData="getSelectionData"
        >
          <!-- 申请数量 -->
          <template slot="goods_num" slot-scope="slotProps">
            <el-input-number v-if="+orderFlag !== 3" v-model="slotProps.row.goods_num" :min="1" :max="slotProps.row.avaliable_num" @change="handleChange(slotProps.row)" />
            <span v-else>{{ slotProps.row.goods_num }}</span>
          </template>
        </CommonTable>
      </el-row>

    </el-form>
    <span slot="footer">
      <el-button @click="dialogVisible = false">取消</el-button>
      <el-button v-if="+orderFlag !== 3" :loading="loading" type="primary" @click="handleSubmit">确认</el-button>
    </span>

    <!-- 添加商品的弹框 -->
    <AddProductDialog ref="AddProductDialog" @getGoodsData="getGoodsData" />

    <!-- 导入添加商品信息 -->
    <UploadTemplate ref="importProductList" :template-code="'GoodSampleChooseGoods'" @submitFile="submitFile" />

  </el-dialog>
</template>

<script>
import { deepClone } from '@/utils/index'
import { debounce } from 'lodash'
import commonListApis from '@/api/commonPage/commonList.js'
import {
  GetCelebrityLibraryList // 红人下拉
} from '@/api/internetCelebrityRoom/internetCelebrityLibrary'
import {
  GetSellerListByCondition // 分销客户下拉
} from '@/api/sellerListNew'
import {
  ResolveAddress // 智能地址识别
} from '@/api/ypOrder/sampleApplicationApi'
import UploadFile from '@/components/UploadFile'
import AreaCascaderSelect from '@/components/AreaCascaderSelect'
import commonMixin from '@/utils/mixins/commonMixin.js'
import { ImportGoods } from '@/api/ypOrder/sampleApplicationApi'
import CommonTable from '@/components/CommonTable'
import UploadTemplate from '@/components/UploadTemplate'
import AddProductDialog from './AddProductDialog'
export default {
  components: {
    UploadFile,
    AreaCascaderSelect,
    CommonTable,
    UploadTemplate,
    AddProductDialog
  },
  mixins: [commonMixin],
  props: {
    objData: {
      type: Object,
      default: () => {}
    },
    orderFlag: {
      type: [Number, String],
      default: 1 // 区分新增修改查看 3 查看
    },
    // 省市区级联菜单数据源
    areaCascaderSelectOptions: {
      type: Array,
      default: () => []
    },
    // 辅助核算项目用来展示的空间
    auxiliaryAccountingProject: {
      type: Array,
      default: () => []
    },
    // 是否跨境，用于判断是否需要填写身份证信息
    isCrossBorder: {
      type: Number,
      default: 0
    },
    // 是否有查看金额权限
    readAmountPower: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      dialogVisible: false,
      formdata: {
        shopList: [],
        celebrityLibraryList: [],
        sellerListByConditionList: []
      },
      loading: false,
      total: 0,
      multipleSelection: [],
      list: [],
      parentData: {}, // 父组件传递的数据
      detail_function_method: 'MapleGoodsSampleApplyTradeGoodDetail',
      initFieldList: [],
      fieldConf: {},
      originalAddress: '', // 智能地址识别
      showComponent: [], // 辅助核算项目展示的控件
      parseLoading: false,
      rules: {
        really_shop_no: [{ required: true, message: '不能为空', trigger: 'change' }],
        celebrity_id: [{ required: true, message: '不能为空', trigger: 'change' }],
        fx_seller_id: [{ required: true, message: '不能为空', trigger: 'change' }],
        receiver_name: [
          { required: true, message: '收件人姓名不能为空', trigger: ['blur', 'change'] },
          { pattern: /^[\u4e00-\u9fa5a-zA-Z0-9\n]+$/, message: '收件人姓名只能输入中文、英文和数字', trigger: ['blur'] }
        ],
        receiver_mobile: [
          { required: true, message: '收件人电话不能为空', trigger: ['blur', 'change'] },
          { pattern: /^1[3-9]\d{9}$/, message: '请输入有效的手机号', trigger: ['blur'] }
        ],
        receiver_area: [{ required: true, message: '省市区不能为空', trigger: 'change' }],
        receiver_address: [
          { required: true, message: '详细地址不能为空', trigger: ['blur', 'change'] },
          { pattern: /^[\u4e00-\u9fa5a-zA-Z0-9\-\/\s()（）]+$/, message: '地址只能包含中文、英文、数字、空格和常见符号', trigger: ['blur'] }
        ],
        idcard_name: [
          { required: true, message: '身份证姓名不能为空', trigger: ['blur', 'change'] },
          { pattern: /^[\u4e00-\u9fa5a-zA-Z0-9]+$/, message: '身份证姓名只能输入中文、英文和数字', trigger: ['blur'] }
        ],
        idcard: [
          { required: true, message: '身份证号码不能为空', trigger: ['blur', 'change'] },
          { pattern: /^(\d{15}|\d{17}[\dXx])$/, message: '身份证号码格式不正确', trigger: ['blur'] }
        ],
        remark: [
          { max: 200, message: '备注长度不能超过 200 个字符', trigger: ['blur', 'change'] },
          {
            validator: (rule, value, callback) => {
              const emojiRegex = /[\uD800-\uDFFF]|[\u{1F600}-\u{1F64F}]|[\u{1F300}-\u{1F5FF}]|[\u{1F680}-\u{1F6FF}]|[\u{1F700}-\u{1F77F}]|[\u{1F900}-\u{1F9FF}]|[\u{2600}-\u{26FF}]|[\u{2700}-\u{27BF}]/gu
              if (emojiRegex.test(value)) {
                callback(new Error('备注不能包含表情符号'))
              } else {
                callback()
              }
            },
            trigger: ['blur', 'change']
          }
        ]
      }

    }
  },
  watch: {
    // 根据辅助核算项目配置，展示对应的控件
    auxiliaryAccountingProject: {
      handler(val) {
        this.showComponent = this.auxiliaryAccountingProject
      },
      deep: true
    }
  },
  created() {
    this.getInfo()
  },

  methods: {

    /**
     * @description: 获取省市区级联数据
     * @return {*}
     */
    async getInfo() {
      // 获取初始化表头
      this.$set(this, 'initFieldList', await this.getUserFieldList(this.detail_function_method))
      // 格式化表头list
      this.formatFieldList()
    },

    /**
     * @description: 格式化表头list
     * @param {*} field_list - 初始化表头list
     * @return {*}
     */
    formatFieldList() {
      let field_lists = [...this.initFieldList]

      // 编辑的时候不展示旺店通单号
      if (+this.orderFlag !== 3) {
        field_lists = field_lists.filter(item => item.field_code !== 'wdt_trade_no')
      }

      // 当没有 readAmountPower 权限的时候，不展示 申请金额 这一列
      if (!this.readAmountPower) {
        field_lists = field_lists.filter(item => item.field_code !== 'goods_amount')
      }

      this.$set(this.fieldConf, 'field_list', field_lists)
    },

    /**
     * @description: 外部调用的打开自己的弹框方法
     * @param {*} isEditMode  true 编辑  false 新增
     * @param {*} data
     * @return {*}
     */
    handleOpenDialog(parentData, rowData, isEditMode) {
      this.dialogVisible = true
      this.$nextTick(() => {
        this.$refs['formdata'].clearValidate()
        this.$refs['formdata'].resetFields()
        this.$set(this, 'list', [])
        this.parentData = deepClone(parentData)

        if (isEditMode) {
        // 编辑模式
          this.updateEditRow(parentData, rowData, isEditMode)
        } else {
        // 新增模式
          this.updateAddRow(parentData, rowData, isEditMode)
        }
      })
    },

    /**
     * @description: 编辑的时候回显数据
     * @param {*} parentData
     * @param {*} rowData
     * @param {*} isEditMode
     * @return {*}
     */
    updateEditRow(parentData, rowData, isEditMode) {
      this.$set(this, 'formdata', deepClone(rowData))
      // 组装省市区级联数据
      const { receiver_province_id, receiver_city_id, receiver_district_id } = this.formdata
      if (receiver_province_id > 0 && receiver_city_id > 0 && receiver_district_id > 0) {
        this.$set(this.formdata, 'receiver_area', [receiver_province_id, receiver_city_id, receiver_district_id])
      } else {
        this.$set(this.formdata, 'receiver_area', [])
      }
      console.log('this.formdata', this.formdata)
      // 回显商品明细数据
      this.$set(this, 'list', (rowData && rowData.goods_list) ? deepClone(rowData.goods_list) : [])

      // 组装店铺、红人、分销客户下拉数据源
      this.assembleDropdownDataSource()
    },

    /**
     * @description: 新增的时候回显数据
     * @param {*} parentData
     * @param {*} rowData
     * @param {*} isEditMode
     * @return {*}
     */
    updateAddRow(parentData, rowData, isEditMode) {
      this.formdata = {
        shopList: [],
        celebrityLibraryList: [],
        sellerListByConditionList: [],
        warehouse_name: '商丘保税仓（C店）'
      }
    },

    /**
     * @description:组装店铺、红人、分销客户下拉数据源
     * @return {*}
     */
    assembleDropdownDataSource() {
      // 拼接数据源回显店铺
      this.$set(this.formdata, 'shopList', [{ shop_no: this.formdata.really_shop_no, shop_name: this.formdata.really_shop_name }])
      // 拼接数据源回显红人
      this.$set(this.formdata, 'celebrityLibraryList', [{ id: this.formdata.celebrity_id, nick_name: this.formdata.celebrity_name }])
      // 拼接数据源回显分销客户
      this.$set(this.formdata, 'sellerListByConditionList', [{ id: this.formdata.fx_seller_id, seller_nickname: this.formdata.fx_seller_name }])
    },

    /**
     * @description: 店铺的远程下拉数据源
     * @param {*} query
     * @return {*}
     */
    remoteGetShopList(query, formdata) {
      if (query) {
        this.GetShopList(query, formdata)
      } else {
        formdata.shopList = []
      }
    },

    GetShopList: debounce(async function(query, formdata) {
      try {
        const PageInfo = {
          page_size: 999,
          page_no: 1
        }
        const params = {
          DocModel: 'Shop',
          queryName: 'GetShop',
          Query: {
            shop_name: query,
            shop_status: '40'
          },
          ...PageInfo
        }
        const paramsObj = {
          module: 'maple',
          params: { ...params }
        }

        const res = await commonListApis.GetDocumentPageList(paramsObj)

        if (res.data.res_status_code === '0') {
          this.$set(formdata, 'shopList', res.data.res_content.data_list)
        } else {
          this.$message.error(res.data.res_message)
        }
      } catch (err) {
        console.log(err)
      }
    }, 200),

    /**
     * @description: 红人的远程下拉数据源
     * @param {*} query
     * @return {*}
     */
    remoteCelebrityLibraryList(query, formdata) {
      if (query) {
        this.GetCelebrityLibraryList(query, formdata)
      } else {
        formdata.celebrityLibraryList = []
      }
    },

    GetCelebrityLibraryList: debounce(async function(query, formdata) {
      try {
        const params = {
          page_no: 1,
          page_size: 999,
          work_times_operator: '>',
          is_inside: -1,
          company_id: -1,
          nick_name: query
        }

        const res = await GetCelebrityLibraryList(params)

        if (res.data.res_status_code === '0') {
          this.$set(formdata, 'celebrityLibraryList', res.data.res_content.data_list)
        } else {
          this.$message.error(res.data.res_message)
        }
      } catch (err) {
        console.log(err)
      }
    }, 200),

    /**
     * @description: 分销客户远程下拉数据源
     * @param {*} query
     * @return {*}
     */
    remoteSellerListByConditionList(query, formdata) {
      if (query) {
        this.GetSellerListByConditionList(query, formdata)
      } else {
        formdata.sellerListByConditionList = []
      }
    },

    GetSellerListByConditionList: debounce(async function(query, formdata) {
      try {
        const params = {
          page_no: 1,
          page_size: 999,
          seller_nickname: query,
          audit_status: 1,
          name_type: -1,
          platform: -1,
          chanel: -1,
          shop_level_name: -1,
          enterprises_type: -1,
          credit_status: -1,
          cooperation_status: -1,
          is_blacklist: 0,
          status: -1
        }

        const res = await GetSellerListByCondition(params)

        if (res.data.res_status_code === '0') {
          this.$set(formdata, 'sellerListByConditionList', res.data.res_content.data_list)
        } else {
          this.$message.error(res.data.res_message)
        }
      } catch (err) {
        console.log(err)
      }
    }, 200),

    /**
     * @description: 触发省市区的级联菜单
     * @param {*} value
     * @param {*} row
     * @return {*}
     */
    changeAreaCascader(value, formdata) {
      // 直接解构 value 数组，简化代码
      const [provinceId, cityId, districtId] = value
      // 更新 row 数据，使用默认值避免赋值时出现 undefined
      formdata.receiver_province_id = provinceId || ''
      formdata.receiver_city_id = cityId || ''
      formdata.receiver_district_id = districtId || ''
    },

    /**
     * @description:上传附件
     * @param {*} i
     * @return {*}
     */
    changeFileList(fileList) {
      this.formdata.file_list = fileList
    },

    /**
     * @description: 打开添加商品弹框
     * @return {*}
     */
    handleOpenProductDialog() {
      const filter_ids = (this.list.length > 0 && this.list.map(item => item.goods_no).join(',')) || '' // 去重过滤字符串逗号拼接
      const data = {
        is_cross_border: this.parentData.is_cross_border,
        filter_ids
      }
      this.$refs.AddProductDialog.openDialog({ ...data })
    },

    /**
     * @description: 引用回调事件
     * @param {Array} selectedData - 选择添加商品的数据
     * @return {type}
     */
    getGoodsData(selectedData) {
      if (selectedData && selectedData.length > 0) {
        const listData = deepClone(selectedData)
        // 循环遍历 list，赋值给每个商品数量默认值为 1
        listData.forEach((item, index) => {
          item.goods_num = 1
          // 申请数量赋值为 1 计算商品申请金额
          // 使用三元表达式判断 price 是否有值
          item.goods_amount = (item.price != null && item.price !== '')
            ? (item.price * item.goods_num).toFixed(2)
            : ''
        })

        this.$set(this, 'list', [...this.list, ...listData])

        // 赋值行号 line_no
        this.list.forEach((item, index) => {
          item['line_no'] = index + 1
        })
      }
    },

    /**
    * @description: 导入商品
    * @return {*}
    */
    handleImport() {
      if (this.list.length > 0) {
        this.$confirm('导入会清空商品数据。是否继续?', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        })
          .then(() => {
            this.$refs.importProductList.handleOpen()
          })
      } else {
        this.$refs.importProductList.handleOpen()
      }
    },

    /**
    * @description: 点击导入确定
    * @param {*} path
    * @return {*}
    */
    submitFile(file_path) {
      const params = {
        file_path,
        is_cross_border: this.parentData.is_cross_border
      }
      ImportGoods(params).then(response => {
        const { res_content, res_message, res_status_code } = response.data
        if (res_status_code === '0') {
          const listData = deepClone(res_content)
          listData.forEach(item => {
            item.goods_amount = (item.price != null && item.price !== '')
              ? (item.price * item.goods_num).toFixed(2) : ''
          })
          this.$set(this, 'list', listData)
          this.$message({
            type: 'success',
            message: '导入成功'
          })
        } else if (res_status_code === '99999') {
          this.$refs.importProductList.submitErrorCb(res_content)
        } else {
          this.$message.error(res_message)
        }
      }).finally(() => {
        this.$refs.importProductList.handleClose()
      })
    },

    /**
     * @description: 勾选数据
     * @param {*} selection
     * @return {*}
     */
    getSelectionData(selection) {
      this.multipleSelection = selection
    },

    /**
     * @description: 对选中的明细列表进行删除
     * @param {type}
     * @return {type}
     */
    handleRemove() {
      const listData = [...this.list]
      this.$confirm('确认删除?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          this.multipleSelection.forEach((el) => {
            listData.forEach((item, index) => {
              if (el.goods_no === item.goods_no) {
                listData.splice(index, 1)
              }
            })
          })
          this.$set(this, 'list', listData)

          // 赋值行号 line_no
          this.list.forEach((item, index) => {
            item['line_no'] = index + 1
          })
        })
    },

    /**
     * @description: 改变申请数量，自动计算当前行的商品申请金额
     * @return {*}
     */
    handleChange(row) {
      row.goods_amount = (row.price != null && row.price !== '') ? (row.goods_num * row.price).toFixed(2) : ''
    },

    /**
     * @description: 智能地址识别填写
     * @return {*}
     */
    async handleAddressParse() {
      if (!this.originalAddress) {
        return this.$message.warning('请先输入地址信息')
      }
      this.parseLoading = true
      try {
        const response = await ResolveAddress({ text: this.originalAddress })
        if (response.data.res_status_code === '0') {
          const { receiver_name, receiver_mobile, receiver_address, receiver_province_id, receiver_city_id, receiver_district_id } = response.data.res_content
          this.$set(this.formdata, 'receiver_name', receiver_name)
          this.$set(this.formdata, 'idcard_name', receiver_name)
          this.$set(this.formdata, 'receiver_mobile', receiver_mobile)
          this.$set(this.formdata, 'receiver_address', receiver_address)
          this.$set(this.formdata, 'receiver_province_id', receiver_province_id)
          this.$set(this.formdata, 'receiver_city_id', receiver_city_id)
          this.$set(this.formdata, 'receiver_district_id', receiver_district_id)

          if (receiver_province_id > 0 && receiver_city_id > 0 && receiver_district_id > 0) {
            this.$set(this.formdata, 'receiver_area', [receiver_province_id, receiver_city_id, receiver_district_id])
          } else {
            this.$set(this.formdata, 'receiver_area', [])
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      } catch (error) {
        this.$message({
          type: 'error',
          message: '地址解析失败，请稍后重试'
        })
      } finally {
        this.parseLoading = false
      }
    },

    /**
     * @description: 点击保存
     * @return {*}
     */
    async handleSubmit() {
      this.$refs['formdata'].validate(async valid => {
        if (!valid) {
          return
        }
        const isValid = this.list.every(item => item.goods_num > 0)
        if (!isValid) {
          return this.$message.error('申请数量不能为空')
        }

        for (const item of this.list) {
          // 校验每一行的成本是否填写
          if (item.price == null || item.price === '') {
            this.$message.error(`第 ${item.line_no} 行: 缺少成本，请联系运维！`)
            return // 如果发现缺少字段，阻止继续执行
          }
        }

        if (!this.list.length) {
          return this.$message.error('商品信息不能为空')
        }

        // 拿到 店铺名称 红人名称 分销客户名称
        const really_shop_name = this.formdata.shopList.length > 0 && this.formdata.shopList.find(item => item.shop_no === this.formdata.really_shop_no).shop_name
        const celebrity_name = this.formdata.celebrityLibraryList.length > 0 && this.formdata.celebrityLibraryList.find(item => item.id === this.formdata.celebrity_id).nick_name
        const fx_seller_name = this.formdata.sellerListByConditionList.length > 0 && this.formdata.sellerListByConditionList.find(item => item.id === this.formdata.fx_seller_id).seller_nickname

        this.formdata.really_shop_name = really_shop_name || ''
        this.formdata.celebrity_name = celebrity_name || ''
        this.formdata.fx_seller_name = fx_seller_name || ''

        // 传入省市区 ID 组装省市区名称
        const { receiver_province_id, receiver_city_id, receiver_district_id } = this.formdata
        const { provinceName, cityName, districtName } = this.getRegionNames(this.areaCascaderSelectOptions, receiver_province_id, receiver_city_id, receiver_district_id)
        this.$set(this.formdata, 'receiver_area', `${provinceName} / ${cityName} / ${districtName}`)

        // 组装商品明细数据
        this.$set(this.formdata, 'goods_list', this.list)

        this.loading = true // 开始加载
        try {
          this.dialogVisible = false // 关闭对话框

          // 如果需要，这里可以添加一些成功后的逻辑，比如刷新列表
          this.$emit('updateShippingAddressData', this.formdata) // 发出更新列表的事件
        } catch (error) {
          this.$message.error('请求发生错误')
        } finally {
          this.loading = false // 结束加载
        }
      })
    }

  }
}
</script>
<style lang="scss" scoped>
.btnColor{
  color: #46b7b7 !important
}
</style>
